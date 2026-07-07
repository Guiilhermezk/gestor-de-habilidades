export default function SkillCard({
  skill,
  onToggleStatus,
  onEdit,
  onDelete,
  pendingId,
}) {
  const isBusy = pendingId === skill.id

  return (
    <article className={`skill-card ${skill.status ? 'is-done' : ''}`}>
      <div className="skill-card__top">
        <span className={`status-pill ${skill.status ? 'done' : 'learning'}`}>
          {skill.status ? 'Aprendida' : 'Em aprendizado'}
        </span>

        <button
          type="button"
          className="ghost-button"
          onClick={() => onToggleStatus(skill)}
          disabled={isBusy}
        >
          {skill.status ? 'Marcar como estudando' : 'Marcar como aprendida'}
        </button>
      </div>

      <h3>{skill.habilidade}</h3>

      <div className="skill-card__actions">
        <button
          type="button"
          className="secondary-button"
          onClick={() => onEdit(skill)}
          disabled={isBusy}
        >
          Editar
        </button>

        <button
          type="button"
          className="danger-button"
          onClick={() => onDelete(skill)}
          disabled={isBusy}
        >
          Excluir
        </button>
      </div>
    </article>
  )
}
