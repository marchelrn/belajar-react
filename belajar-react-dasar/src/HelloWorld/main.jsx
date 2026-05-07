import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import HelloWorld from "./HelloWorld.jsx";
import Container from "./Container.jsx";
import TodoList from "../TodoList/TodoList.jsx";
import Table from "../Table/Table.jsx";
import AlertButton from "../Button/AlertButton.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <Container>
            <HelloWorld />
            <TodoList />
            <Table />
            <AlertButton text="Klik Saya" />
        </Container>
    </StrictMode>
)