import { useState } from 'react';
import EmailField from '../EmailField/EmailField';
import './ContactForm.css';
import Comments from '../Comments/Comments';

export default function ContactForm() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [validEmail, setValidEmail] = useState(false);
    const [comments, setComments] = useState(() => {
        const savedComments = localStorage.getItem('contactFormData');
        return savedComments ? [JSON.parse(savedComments)] : [];
    });

    function onSubmit(e) {
        e.preventDefault();
        localStorage.setItem('contactFormData', JSON.stringify({ email, message }));
        console.log('Form submitted:', { email, message });
    }

    return (
        <>
            <form className="contact-form">
                <h2>Donnez-nous votre avis !</h2>
                <EmailField email={email} setEmail={setEmail} setValidEmail={setValidEmail} />
                <label>
                    Message:
                    <textarea name="message" required onKeyUp={(e) => setMessage(e.target.value)}></textarea>
                </label>
                {validEmail && <button onClick={onSubmit}>Envoyer</button>}
            </form>
            {comments && comments.map((comment, index) => (
                <Comments key={index} comment={comment} />
            ))}
        </>
    )
}