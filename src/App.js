
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ChatBox from "./Screen/ChatBox"
import Appointments from './Screen/Appointments';

function App() {
    return (
        <><BrowserRouter>
            <Routes>
                <Route path="/" element={<ChatBox />}></Route>
                <Route path="/myappointments" element={<Appointments />}></Route>
            </Routes>
        </BrowserRouter>
        </>
    );
}

export default App;
