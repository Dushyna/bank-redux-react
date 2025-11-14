import './App.css'
import Operation from "./components/Operation.jsx";
import Balance from "./components/Balance.jsx";

function App() {
    return (
        <div className="min-h-screen">
            <Balance />
            <Operation/>
        </div>
    )
}

export default App
