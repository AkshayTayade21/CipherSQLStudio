
function QuestionPanel({assignment}){
    if(!assignment) return null;

    return(
        <div className="card">
            <h2>{assignment.title}</h2>
            <p>{assignment.question}</p>
            <small>Difficulty: {assignment.difficulty}</small>
        </div>
    )
}

export default QuestionPanel;