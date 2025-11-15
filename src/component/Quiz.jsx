import { useEffect, useState } from "react";
import { quizList } from "../QuizList";

const Quiz = () => {
    const [selectedOption, setSelectedOption] = useState("");
    const [userAnswers, setUserAnswers] = useState(Array.from(quizList.length));
    const [currentQuestions, setCurrentQuestion] = useState(0);

    const handleSelect = (option, index) => {
        setSelectedOption(option);
        const newUserAnswers = [...userAnswers];
        newUserAnswers[currentQuestions] = index;
        setUserAnswers(newUserAnswers);
    };

    const next = () => {
        setCurrentQuestion(currentQuestions + 1); 
    };
    const previous = () => {
        if (currentQuestions > 0) {
            setCurrentQuestion(currentQuestions - 1);
        } 
    };
    useEffect(() => {
        const answer = Number(userAnswers[currentQuestions]);
        const pastOptionSelected = quizList[currentQuestions].options[answer];

        answer !== undefined
            ? setSelectedOption(pastOptionSelected)
            : setSelectedOption("");

    }, [currentQuestions, userAnswers]);






    return (
        <>
            <div>

                <p className="question">{quizList[currentQuestions].question}</p>
                {quizList[currentQuestions].options.map((option, index) => (
                    <button
                        key={option}
                        onClick={() => handleSelect(option, index)}
                        className="option"
                        disabled={!!selectedOption && selectedOption!== option}
                    >
                        {option}
                    </button>
                ))}
                {selectedOption ? (
                    selectedOption === quizList[currentQuestions].answer ? (
                        <p className="correct">Your answer is correct</p>
                    ) : (
                        <p className="incorrect">Your answer is incorrect</p>
                    )
                ) : <></>}
                <p>Your answer: {selectedOption}</p>
                <div className="nav-buttons">
                    <button onClick={previous} disabled={currentQuestions ===0}>Previous</button>
                    <button onClick={next} disabled={currentQuestions === quizList.length-1}>Next </button>
                </div>
                <div className="question-counter"><p>Question: {currentQuestions+1}/{quizList.length}</p></div>
            </div>
        </>
    );
};

export default Quiz;
