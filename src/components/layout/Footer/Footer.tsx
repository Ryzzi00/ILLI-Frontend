export const Footer = () => {
    const date = new Date();

    return (
        <footer className="mx-auto text-center">
            <p>
                Created by <a href="https://github.com/ryzzi00" target="_blank" className="text-blue-500 hover:underline">Ryzzi00</a> in partnership with <a href="https://pumcom.com" target="_blank" className="text-blue-500 hover:underline">PUMCOM</a> - {date.getFullYear()}
            </p>
        </footer>
    );
}