import Todo from "./Todo";

export default function TodoList() {
    const data = [
        {   
            id: 0,
            text: "Learn HTML",
            IsComplete: true,
            IsDeleted: false
        },
        {
            id: 1,
            text: "Learn CSS",
            IsComplete: true,
            IsDeleted: false
        },
        {
            id: 2,
            text: "Learn JavaScript",
            IsComplete: true,
            IsDeleted: false
        },
        {
            id: 3,
            text: "Learn ReactJS",
            IsComplete: false,
            IsDeleted: true
        },
        {
            id: 4,
            text: "Learn ReactJS Router",
            IsComplete: false,
            IsDeleted: false
        }
    ]
    return (
        <ul>
            {data.map((item) => (
                <Todo key={item.id} {...item}/>
            ))}
        </ul>
    )
}