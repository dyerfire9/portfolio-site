import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import Software from './components/Software/Software';
import Timeline from './components/Timeline/Timeline';
import Projects from './components/Projects/Projects';
import Education from './components/Education/Education';
import Contact from './components/Contact/Contact';
import './App.css';

export default function App() {
    return (
        <div className="App" id="top">
            <Navbar />
            <main>
                <Home />
                <Projects />
                <Timeline />
                <Software />
                <Education />
            </main>
            <Contact />
        </div>
    );
}
