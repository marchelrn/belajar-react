export default function AlertButton({text}) {
    function handleClick() {
        alert("Anda akan diarahkan ke halaman utama");
        window.location.href = "index.html";
    }
    return (
        <button onClick={handleClick}>{text}</button>
    )
}