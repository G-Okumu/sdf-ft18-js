
const student = {
    name: "Rosemary",
    age: 17,
    scores: [67, 0, 90]
};

// calculates average for a student.
function calculateAverage(scores) {
    let total = 0;

    for (let score of scores) {
        total = total + score
    }

    return total / scores.length;

};

// according to the average, is the student passing or not?
// a fn that tells us if a student passes or is on fail

const isPassing = (average) => average >= 80;

// Report Display

(

    function (){

        let averageForStudent = calculateAverage(student.scores);

        console.log("Student Name: " + student.name);
        console.log("Score Average: " + averageForStudent);
        console.log("Is this passing: " + isPassing(averageForStudent));

    }

)()