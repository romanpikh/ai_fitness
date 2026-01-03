import logging
from typing import Optional

from openai import OpenAIError, APIError, RateLimitError, APIConnectionError
from fastapi import Depends, HTTPException, status
from fastapi_users import FastAPIUsers
from tenacity import retry, stop_after_attempt, wait_exponential, retry_if_exception_type

from app.core.config import OPENAI_MODEL, open_ai_client
from app.models.user import User
from app.schemas.user import ChatRequest, ChatResponse
from app.services.nutrition import calculate_bmr, calculate_tdee, adjust_calories, split_macros
from app.users.routers import current_active_user

logger = logging.getLogger(__name__)


@retry(
    retry=retry_if_exception_type((APIConnectionError, RateLimitError)),
    stop=stop_after_attempt(2),
    wait=wait_exponential(multiplier=1, min=2, max=10)
)
async def call_openai_with_retry(client, model, messages, **kwargs):
    return await client.chat.completions.create(
        model=model,
        messages=messages,
        **kwargs
    )


async def services_chat(request: ChatRequest, user: Optional[User] = Depends(current_active_user)) -> ChatResponse:
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required"
        )
    try:
        bmr = calculate_bmr(user.weight, user.height, user.age, user.sex)
        tdee = calculate_tdee(bmr, user.activity_level.value if user.activity_level else "medium")
        calories = adjust_calories(tdee, user.goal.value if user.goal else "maintain")
        macros = split_macros(calories)
    except (ValueError, ZeroDivisionError, AttributeError) as e:
        logger.error(f"Calculation error for user {user.id}: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error calculating nutritional values"
        )

    prompt = f"""
    You are a fitness and nutrition assistant.

    User profile:
    - Age: {user.age} years
    - Weight: {user.weight} kg
    - Height: {user.height} cm
    - Goal: {user.goal.value if user.goal else 'maintain'}
    - Activity level: {user.activity_level.value if user.activity_level else 'medium'}

    Question: {request.message}

    Please provide a detailed, practical recommendation for a meal or workout plan that fits within:
    - Calories: {round(calories)} kcal
    - Protein: {macros['protein']} g
    - Fat: {macros['fat']} g
    - Carbs: {macros['carbs']} g

    Format your answer clearly. If it's a meal, include specific ingredients and portions. 
    If it's a workout, provide exercises, sets, and duration.
    """
    try:
        messages = [
            {"role": "system", "content": "You are a helpful fitness and nutrition assistant."},
            {"role": "user", "content": prompt}
        ]

        response = await call_openai_with_retry(
            open_ai_client,
            OPENAI_MODEL,
            messages,
            temperature=0.2,
            max_tokens=800
        )

        reply = response.choices[0].message.content

        if not reply or len(reply.strip()) == 0:
            raise ValueError("Empty response from OpenAI")
    except RateLimitError as e:
        logger.error(f"OpenAI rate limit exceeded: {e}")
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many requests. Please try again later."
        )
    except APIConnectionError as e:
        logger.error(f"OpenAI connection error: {e}")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to connect to AI service. Please try again later."
        )
    except APIError as e:
        logger.error(f"OpenAI API error: {e}")
        if e.status_code == 401:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="AI service authentication error"
            )
        elif e.status_code == 404:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="AI model not found"
            )
        else:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="AI service error"
            )
    except OpenAIError as e:
        logger.error(f"OpenAI general error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error communicating with AI service"
        )

    except TimeoutError:
        logger.error("OpenAI request timeout")
        raise HTTPException(
            status_code=status.HTTP_504_GATEWAY_TIMEOUT,
            detail="AI service timeout. Please try again."
        )

    return ChatResponse(
        reply=reply,
        calories=round(calories),
        protein=macros["protein"],
        fat=macros["fat"],
        carbs=macros["carbs"],
    )


async def services_demo_chat(request: ChatRequest) -> ChatResponse:
    """Demo chat service without authentication - uses generic user profile"""
    try:
        # Use generic values for demo
        demo_bmr = calculate_bmr(70, 170, 30, "male")  # Generic profile
        demo_tdee = calculate_tdee(demo_bmr, "medium")
        demo_calories = adjust_calories(demo_tdee, "maintain")
        demo_macros = split_macros(demo_calories)
    except (ValueError, ZeroDivisionError) as e:
        logger.error(f"Calculation error in demo chat: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error calculating nutritional values"
        )

    prompt = f"""
    You are a fitness and nutrition assistant helping a potential new user.

    Generic profile (for demo purposes):
    - Age: 30 years
    - Weight: 70 kg
    - Height: 170 cm
    - Goal: maintain weight
    - Activity level: moderate

    Question: {request.message}

    Please provide a helpful, practical recommendation. Keep it concise and actionable.
    If it's about meal planning, suggest specific foods and portions.
    If it's about workouts, provide exercises with sets and reps.

    Important: End your response with a friendly note mentioning they can sign up for a personalized experience.
    """

    try:
        messages = [
            {"role": "system", "content": "You are a helpful fitness and nutrition assistant for demo users."},
            {"role": "user", "content": prompt}
        ]

        response = await call_openai_with_retry(
            open_ai_client,
            OPENAI_MODEL,
            messages,
            temperature=0.3,
            max_tokens=500  # Shorter responses for demo
        )

        reply = response.choices[0].message.content

        if not reply or len(reply.strip()) == 0:
            raise ValueError("Empty response from OpenAI")

    except RateLimitError as e:
        logger.error(f"OpenAI rate limit exceeded in demo: {e}")
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many requests. Please try again later."
        )
    except APIConnectionError as e:
        logger.error(f"OpenAI connection error in demo: {e}")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to connect to AI service. Please try again later."
        )
    except (APIError, OpenAIError) as e:
        logger.error(f"OpenAI error in demo: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Error communicating with AI service"
        )
    except TimeoutError:
        logger.error("OpenAI request timeout in demo")
        raise HTTPException(
            status_code=status.HTTP_504_GATEWAY_TIMEOUT,
            detail="AI service timeout. Please try again."
        )

    return ChatResponse(
        reply=reply,
        calories=round(demo_calories),
        protein=demo_macros["protein"],
        fat=demo_macros["fat"],
        carbs=demo_macros["carbs"],
    )