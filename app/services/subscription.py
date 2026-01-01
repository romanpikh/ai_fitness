import json

from sqlalchemy.future import select
from sqlalchemy.orm import selectinload
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import OPENAI_MODEL, open_ai_client
from app.models import User, Progress
from app.services.chat import call_openai_with_retry


async def generate_weekly_plan(db: AsyncSession, user):
    """
    Generates a personalized weekly nutrition and training plan for 7 days.
    """
    bmr = user.bmr
    tdee = user.tdee
    macros = user.macros

    result = await db.execute(
        select(Progress).where(Progress.user_id == user.id)
    )
    progress_entries = result.scalars().all()

    progress_history = []
    for entry in progress_entries:
        progress_history.append({
            "date": entry.created_at.strftime("%Y-%m-%d"),
            "weight": entry.weight,
            "chest": entry.chest,
            "waist": entry.waist,
            "hips": entry.hips
        })

    prompt = f"""
    You are a professional fitness and nutrition coach. 
    Your task is to create a personalized 7-day meal and workout plan for a user.

    User profile:
    - Age: {user.age} years
    - Weight: {user.weight} kg
    - Height: {user.height} cm
    - Sex: {user.sex}
    - Goal: {user.goal.value if user.goal else 'maintain'} (e.g., lose weight, gain muscle, maintain)
    - Activity level: {user.activity_level.value if user.activity_level else 'medium'}
    - BMR (basal metabolic rate): {bmr} kcal
    - TDEE (total daily energy expenditure): {tdee} kcal
    - Daily macronutrient targets: {macros['protein']} g protein, {macros['fat']} g fat, {macros['carbs']} g carbs

    User progress history: {json.dumps(progress_history)}

    Instructions:
    1. Create a meal plan for 7 days including breakfast, lunch, dinner, and snacks.
    2. Include daily workout suggestions (type, duration, intensity).
    3. Ensure calories and macros per day match TDEE and target ratios.
    4. Suggest variation for meals across the week.
    5. Return the result strictly as raw JSON only, without markdown, without code blocks, without extra text.

    {{
        "monday": {{
            "breakfast": "...",
            "lunch": "...",
            "dinner": "...",
            "snacks": "...",
            "training": "..."
        }},
        "tuesday": {{ ... }},
        ...
        "sunday": {{ ... }}
    }}
    """

    response = await call_openai_with_retry(
        open_ai_client,
        OPENAI_MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3,
        max_tokens=1200
    )

    plan_text = response.choices[0].message.content.strip()
    try:
        plan_json = json.loads(plan_text)
    except json.JSONDecodeError:
        plan_json = {"raw_text": plan_text}
    return plan_json


async def generate_shopping_list(db: AsyncSession, user):
    """
    Generates a shopping list and a selection of recipes for a meal plan.
    """

    tdee = user.tdee
    macros = user.macros

    result = await db.execute(
        select(Progress).where(Progress.user_id == user.id)
    )
    progress_entries = result.scalars().all()

    progress_history = [
        {
            "date": entry.created_at.strftime("%Y-%m-%d"),
            "weight": entry.weight,
            "chest": entry.chest,
            "waist": entry.waist,
            "hips": entry.hips
        }
        for entry in progress_entries
    ]

    prompt = f"""
        You are a professional nutritionist. Create a **weekly shopping list** and **simple recipes** for a user.

        User profile:
        - Age: {user.age} years
        - Weight: {user.weight} kg
        - Height: {user.height} cm
        - Sex: {user.sex}
        - Goal: {user.goal.value if user.goal else 'maintain'}
        - Activity level: {user.activity_level.value if user.activity_level else 'medium'}
        - TDEE (daily energy expenditure): {round(tdee)} kcal
        - Macronutrients per day: {macros['protein']} g protein, {macros['fat']} g fat, {macros['carbs']} g carbs

        User progress history: {json.dumps(progress_history)}

        Instructions:
        1. Generate a **shopping list** for 7 days, including quantities.
        2. Include **3-5 simple recipes** using items from the shopping list.
        3. Recipes should be easy to cook in under 30 minutes.
        4. Return the result strictly as raw JSON only, without markdown, without code blocks, without extra text.


        {{
            "shopping_list": [
                {{"item": "chicken breast", "amount": "2 kg"}},
                {{"item": "rice", "amount": "1.5 kg"}}
            ],
            "recipes": [
                {{
                    "name": "Chicken with Rice",
                    "ingredients": ["chicken breast", "rice", "olive oil"],
                    "instructions": "Pan-fry chicken, cook rice, mix, cook 20 minutes."
                }}
            ]
        }}
        """

    response = await call_openai_with_retry(
        open_ai_client,
        OPENAI_MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3,
        max_tokens=1200
    )

    shopping_text = response.choices[0].message.content.strip()
    try:
        shopping_json = json.loads(shopping_text)
    except json.JSONDecodeError:
        shopping_json = {"raw_text": shopping_text}
    return shopping_json