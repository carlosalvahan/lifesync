import './CreditHeader.scss';

function CreditHeader() {
    return (
        <div className="credit-header-container">
            <div className="credit-header-main">
                <div className="credit-title">
                    <h6>Good morning!</h6>
                </div>
                <div className="credit-button">
                    +
                </div>
            </div>
            <div className="credit-header-offset">
                <div className="credit-utilization-container">
                    <div className="credit-utilization-content">
                        I am util
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreditHeader;