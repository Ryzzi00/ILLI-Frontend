import { Link } from "react-router-dom";
import { Button } from "../../ui/Button";

export const Header = () => {
    return (
        <header className="flex justify-center items-center my-4 flex-row gap-4">
            <Link to="/"><img src="vite.svg" alt="logo" /></Link>
            <Link to="/about">
                <Button>About</Button>
            </Link>
        </header>
    );
}