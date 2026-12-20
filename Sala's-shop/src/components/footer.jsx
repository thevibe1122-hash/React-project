export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-brand">
                <span className="footer-mark">S</span>
                <div>
                    <strong>Sala's Shop</strong>
                    <p>Fuel for every goal.</p>
                </div>
            </div>
            <p className="footer-copy">&copy; {new Date().getFullYear()} Sala's Shop. All rights reserved.</p>
        </footer>
    )
}
