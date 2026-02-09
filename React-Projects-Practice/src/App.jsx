//This component composes other components.
import Header from "./components/Header";
import UserCard from "./components/UserCard";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Header />
      <UserCard name="Mohsin" role="React Intern" isActive={true} />
      <Footer />
    </div>
  );
}

export default App;

