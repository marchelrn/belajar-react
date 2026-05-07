import Row from "./Row";

export default function Table(){
    return (
        <table border="1" >
            <tbody>
                <Row id="1" text="Baris Pertama" />
                <Row id="2" text="Baris Kedua" />
                <Row id="3" text="Baris Ketiga" />
            </tbody>
        </table>
    )
}