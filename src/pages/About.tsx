import { Helmet } from "@dr.pogodin/react-helmet";

export const About = () => {
    return (
        <>
            <Helmet>
                <title>About - ILLI</title>
                <meta name="description" content="ILLI is open-source minimalist link shortener" />
            </Helmet>

            <h2>About page</h2>
        </>
    );
}