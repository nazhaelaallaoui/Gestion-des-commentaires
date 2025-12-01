import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addComment, resetComments, deleteComment } from './commentsSlice';

const Comments = () => {
  const [user, setUser] = useState('');
  const [texte, setTexte] = useState('');
  const dispatch = useDispatch();
  
  // Sélectionner tous les commentaires depuis le store
  const comments = useSelector((state) => state.comments.comments);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user.trim() && texte.trim()) {
      dispatch(addComment(user, texte));
      setUser('');
      setTexte('');
    }
  };

  const handleReset = () => {
    if (window.confirm('Voulez-vous vraiment réinitialiser tous les commentaires ?')) {
      dispatch(resetComments());
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h1>Gestion des commentaires</h1>
      
      {/* Formulaire */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
        <h2>Votre nom</h2>
        <input
          type="text"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          placeholder="Entrez votre nom"
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '15px',
            fontSize: '16px',
          }}
        />
        
        <h2>Votre commentaire</h2>
        <textarea
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          placeholder="Entrez votre commentaire"
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '15px',
            fontSize: '16px',
            minHeight: '100px',
          }}
        />
        
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#4CAF50',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Ajouter le commentaire
          </button>
          
          <button
            type="button"
            onClick={handleReset}
            style={{
              padding: '10px 20px',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Réinitialiser
          </button>
        </div>
      </form>
      
      {/* Liste des commentaires */}
      <div>
        <h2>Commentaires ({comments.length})</h2>
        {comments.length === 0 ? (
          <p style={{ color: '#666', fontStyle: 'italic' }}>
            Aucun commentaire pour le moment.
          </p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {comments.map((comment) => (
              <li
                key={comment.id}
                style={{
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  padding: '15px',
                  marginBottom: '10px',
                  backgroundColor: '#f9f9f9',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <strong style={{ color: '#333' }}>{comment.user}</strong>
                  <button
                    onClick={() => dispatch(deleteComment(comment.id))}
                    style={{
                      backgroundColor: 'transparent',
                      border: 'none',
                      color: '#f44336',
                      cursor: 'pointer',
                      fontSize: '14px',
                    }}
                  >
                    Supprimer
                  </button>
                </div>
                <p style={{ marginTop: '10px', color: '#555' }}>{comment.texte}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Comments;