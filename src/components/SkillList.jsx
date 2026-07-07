import SkillCard from './SkillCard'

export default function SkillList({
  skills,
  onToggleStatus,
  onEdit,
  onDelete,
  pendingId,
}) {
  if (!skills.length) {
    return (
      <section className="empty-state">
        <p className="section-label">Lista vazia</p>
        <h3>Nenhuma habilidade encontrada</h3>
        <p>Adicione uma nova habilidade ou ajuste a busca para ver outros resultados.</p>
      </section>
    )
  }

  return (
    <section className="skills-grid">
      {skills.map((skill) => (
        <SkillCard
          key={skill.id}
          skill={skill}
          onToggleStatus={onToggleStatus}
          onEdit={onEdit}
          onDelete={onDelete}
          pendingId={pendingId}
        />
      ))}
    </section>
  )
}
