export const activityInfoContent = {
    heroContentTitle: {
        ru: {textBlock1: "Как определить", textBlock2:  "уровень активности?"},
        en: {textBlock1: "How to determine", textBlock2: "your activity level?"}
    },
    heroContentDescription: {
        ru: "Твой ритм — твои правила. Коэффициент активности помогает калькулятору понять, сколько энергии ты тратишь на самом деле: от спокойных рабочих будней за компьютером до интенсивных тренировок. Это нужно, чтобы подобрать рацион, который работает на тебя, а не против тебя.",
        en: "Your rhythm, your rules. The activity level helps the calculator understand how much energy you actually burn: from quiet workdays at the computer to intense workouts. This is necessary to choose a diet that works for you, not against you."
    },
    continueContentTitle: {
        ru: {textBlock1:"Вернёмся и", textBlock2: "продолжим?"},
        en: {textBlock1: "Shall we head back and", textBlock2: "continue?"}
    },
    continueContentDescription: {
        ru: "Самое важное и интересное — впереди. Сделай еще шаг, чтобы получить четкий и персональный план под свои цели.",
        en: "The most important and interesting part is ahead. Take another step to get a clear, personalized plan tailored to your goals."
    },
    continueBtn: {
        ru: "Продолжить",
        en: "Continue"
    }
};

export const levels = [
    {
        title: {ru: "Малоподвижный / Сидячий", en: "Sedentary"},
        text: {
            ru: "Сидячая работа, отсутствие регулярных тренировок и минимум пеших прогулок в течение дня.",
            en: "Sedentary work, lack of regular workouts, and minimal walking throughout the day."
        },
        bgColor: "#5B893C",
        illustration: '../assets/icons/arrow_circle_right.svg'

    },
    {
        title: {ru: "Лёгкая активность", en: "Light activity"},
        text: {
            ru: "Небольшая активность, легкие бытовые нагрузки или короткие прогулки 1–3 раза в неделю.",
            en: "Low activity, light household chores, or short walks 1–3 times a week."
        },
        bgColor: "#224B2B",
        illustration: '../assets/icons/arrow_circle_right.svg'
    },
    {
        title: {ru: "Средняя активность", en: "Moderate activity"},
        text: {
            ru: "Умеренные тренировки 3–5 раз в неделю или активный ритм жизни в течение дня.",
            en: "Moderate workouts 3–5 times a week or an active lifestyle during the day."
        },
        bgColor: "#5B893C",
        illustration: '../assets/icons/arrow_circle_right.svg'
    },
    {
        title: {ru: "Высокая активность", en: "High activity"},
        text: {
            ru: "Интенсивные тренировки 6–7 раз в неделю, тяжелая физическая работа или регулярные серьезные нагрузки.",
            en: "Intensive workouts 6–7 times a week, heavy physical labor, or regular serious exertion."
        },
        bgColor: "#224B2B",
        illustration: '../assets/icons/arrow_circle_right.svg'
    },
    {
        title: {ru: "Очень высокая активность", en: "Very high activity"},
        text: {
            ru: "Экстремальные нагрузки, профессиональный спорт или тяжелый физический труд плюс ежедневные тренировки.",
            en: "Extreme exertion, professional sports, or heavy physical labor combined with daily workouts."
        },
        bgColor: "#DE5D1A",
        illustration: '../assets/icons/arrow_circle_right.svg'
    }
];