import { Helmet } from "@dr.pogodin/react-helmet";
import { Button } from "../components/ui/Button";

export const Home = () => {
    return (
        <>
            <Helmet>
                <title>Home - ILLI</title>
                <meta name="description" content="ILLI is open-source minimalist link shortener" />
            </Helmet>

            <h2>Home page</h2>
            <Button>Hello</Button>
        </>
    );
}