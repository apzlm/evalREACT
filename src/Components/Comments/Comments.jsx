import './Comments.css';

export default function Comments(comment) {
    return (
        <>
            <div className="email">{comment.comment.email}</div>
            <div className="message">{comment.comment.message}</div>
        </>
    )
}