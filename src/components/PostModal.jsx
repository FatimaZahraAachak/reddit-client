import { Modal } from 'react-responsive-modal';
import 'react-responsive-modal/styles.css';
import { useState } from 'react';


export default function PostModal({ post }) {

    const [open, setOpen] = useState(false);

    const onOpenModal = () => setOpen(true);
    const onCloseModal = () => setOpen(false);

    return (
        <div>
            <button onClick={onOpenModal}>Voir en detail...</button>
            <Modal open={open} onClose={onCloseModal} center>
                <h2>Voir en detail...</h2>
                <article className="post-card">
                    {post.imageUrl && (
                        <div className="post-card__media">
                            <img src={post.imageUrl} alt={post.title} loading="lazy" />
                        </div>
                    )}
                    <div className="post-card__body">
                        <h3 className="post-card__title">{post.title}</h3>
                        <p className="post-card__meta">by {post.author} • ⭐ {post.score}</p>
                        {post.content && <p className="post-card__content">{post.content}</p>}
                    </div>
                </article>
            </Modal>
        </div>
    );
}