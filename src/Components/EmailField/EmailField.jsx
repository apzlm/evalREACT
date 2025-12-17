import "./EmailField.css";

export default function EmailField({ email, setEmail, setValidEmail }) {
    
    function onEmailChange(newEmail) {
        setEmail(newEmail);
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        setValidEmail(emailRegex.test(newEmail));
    };

    return (
        <div className="email-field">
            <label>
                Email:
                <input  
                    type="email" 
                    value={email} 
                    onChange={(e) => onEmailChange(e.target.value)} 
                    required 
                />
            </label>
        </div>
    );
}