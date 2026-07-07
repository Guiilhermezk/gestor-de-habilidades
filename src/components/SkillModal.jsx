import { useEffect, useState } from 'react'

const defaultForm = {
  habilidade: '',
  status: false,
}

export default function SkillModal({ isOpen, mode, initialData, onClose, onSubmit, isSaving }) {
  const [form, setForm] = useState(defaultForm)

  useEffect(() => {
    if (!isOpen) {
      return
    }

    if (initialData) {
      setForm({
        habilidade: initialData.habilidade ?? '',
        status: Boolean(initialData.status),
      })
      return
    }

    setForm(defaultForm)
  }, [initialData, isOpen])

  useEffect(() => {
    if (!isOpen) {
      return
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) {
    return null
  }

  function handleChange(event) {
    const { name, value, checked, type } = event.target

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit(form)
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <div>
            <p className="section-label">{mode === 'edit' ? 'Atualizacao' : 'Nova habilidade'}</p>
            <h3>{mode === 'edit' ? 'Editar habilidade' : 'Cadastrar habilidade'}</h3>
          </div>

          <button type="button" className="close-button" onClick={onClose}>
            Fechar
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <label>
            Nome da habilidade
            <input
              type="text"
              name="habilidade"
              placeholder="Digite sua habilidade"
              value={form.habilidade}
              onChange={handleChange}
              required
            />
          </label>

          <label className="checkbox-row">
            <input
              type="checkbox"
              name="status"
              checked={form.status}
              onChange={handleChange}
            />
            <span>Ja aprendi essa habilidade</span>
          </label>

          <div className="modal-actions">
            <button type="button" className="secondary-button" onClick={onClose}>
              Cancelar
            </button>

            <button type="submit" className="primary-button" disabled={isSaving}>
              {isSaving ? 'Salvando...' : mode === 'edit' ? 'Salvar alteracoes' : 'Adicionar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
