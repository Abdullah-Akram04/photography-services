import "./App.css";
import Header from "./components/Header";
import Services from "./components/Services";
import Video from "./components/Video";
import Bundleslist from "./components/Bundleslist";


function App() {
    return (<>
    
        <div className="App">
            <Header />
            <Services />
            <Video />
            <Bundleslist />
        </div>
</>
    );
}

export default App;
