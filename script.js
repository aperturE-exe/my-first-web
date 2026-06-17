function submitQuiz() {
    let score = 0;

    let answers = {
        q1: "b",
        q2: "c",
        q3: "a",
        q4: "b",
        q5: "c"
    };

    for (let key in answers) {
        let userAnswer = document.querySelector(`input[name=${key}]:checked`);
        if (userAnswer && userAnswer.value === answers[key]) {
            score++;
        }
    }

    document.getElementById("result").innerHTML = 
        "Skor Anda: " + score + " / 5";
}