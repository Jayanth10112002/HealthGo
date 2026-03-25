/**
 * Type definitions (JSDoc) for the HealthApp.
 * These serve as documentation and IDE hints since we are using plain JS.
 */

/**
 * @typedef {Object} UserProfile
 * @property {string} id
 * @property {string} name
 * @property {number} age
 * @property {'male'|'female'|'other'} gender
 * @property {number} height  - in cm
 * @property {number} weight  - in kg
 * @property {string} createdAt
 */

/**
 * @typedef {Object} WaterLog
 * @property {string} id
 * @property {number} amount  - in ml
 * @property {string} timestamp
 */

/**
 * @typedef {Object} SleepLog
 * @property {string} id
 * @property {string} bedtime   - ISO string
 * @property {string} wakeTime  - ISO string
 * @property {number} duration  - in hours
 * @property {1|2|3|4|5} quality
 * @property {string} date
 */

/**
 * @typedef {Object} WorkoutLog
 * @property {string} id
 * @property {string} name
 * @property {string} type  - e.g. 'strength', 'cardio', 'flexibility'
 * @property {number} duration  - in minutes
 * @property {number} caloriesBurned
 * @property {Exercise[]} exercises
 * @property {string} date
 */

/**
 * @typedef {Object} Exercise
 * @property {string} name
 * @property {number} sets
 * @property {number} reps
 * @property {number} weight  - in kg
 */

/**
 * @typedef {Object} NutritionLog
 * @property {string} id
 * @property {string} mealName
 * @property {number} calories
 * @property {number} protein   - in g
 * @property {number} carbs     - in g
 * @property {number} fats      - in g
 * @property {'breakfast'|'lunch'|'dinner'|'snack'} mealType
 * @property {string} date
 */

/**
 * @typedef {Object} BMIRecord
 * @property {string} id
 * @property {number} weight   - in kg
 * @property {number} height   - in cm
 * @property {number} bmi
 * @property {string} category - 'Underweight'|'Normal'|'Overweight'|'Obese'
 * @property {string} date
 */

/**
 * @typedef {Object} MoodLog
 * @property {string} id
 * @property {1|2|3|4|5} mood
 * @property {string} note
 * @property {string[]} tags
 * @property {string} date
 */

/**
 * @typedef {Object} Streak
 * @property {string} feature
 * @property {number} current
 * @property {number} best
 * @property {string} lastLoggedDate
 */
