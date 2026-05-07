export default function Todo({text, IsComplete, IsDeleted = false}) {
    if (IsDeleted) {
        return null;
    } else{
        return (
            <li>
                {IsComplete ? <del>{text}</del> : text}
            </li>
        )
    }
}1