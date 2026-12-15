import { useState } from "react";
import { useUser } from "../context/UserContext";

function ProfileCard() {
  const { userName, handle, avatar, bio, setBio } = useUser();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(bio);

  return (
    <section className="profile-card">
      <div className="profile">
        <div className="avatar">
          {avatar ? <img src={avatar} alt="avatar" className="avatar-preview" /> : <div className="avatar-placeholder">{userName.charAt(0).toUpperCase() || "?"}</div>}
        </div>
        <div className="profile-info">
          <h2>{userName} <i className="online-dot" title="онлайн" /></h2>
          <p className="profile-handle">@{handle}</p>
        </div>
      </div>
      {editing ? (
        <div className="bio-edit">
          <textarea value={draft} onChange={e => setDraft(e.target.value)} rows="2" />
          <div className="post-edit-actions">
            <button className="btn-primary" onClick={() => { setBio(draft.trim() || bio); setEditing(false); }}>Сохранить</button>
            <button onClick={() => { setDraft(bio); setEditing(false); }}>Отмена</button>
          </div>
        </div>
      ) : (
        <p className="profile-description">{bio} <button className="edit-button" onClick={() => { setDraft(bio); setEditing(true); }}>Изменить статус</button></p>
      )}
    </section>
  );
}
export default ProfileCard;