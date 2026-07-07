import { useEffect, useState } from 'react'
import api, { normalizeSkill } from '../services/api'
import SearchBar from '../components/SearchBar'
import SkillList from '../components/SkillList'
import SkillModal from '../components/SkillModal'

export default function HomePage() {
  const [skills, setSkills] = useState([])
  const [search, setSearch] = useState('')
  const [searchInput, setSearchInput] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalMode, setModalMode] = useState('create')
  const [selectedSkill, setSelectedSkill] = useState(null)
  const [pendingId, setPendingId] = useState(null)
  const [isSaving, setIsSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function loadSkills() {
      try {
        setIsLoading(true)
        setErrorMessage('')
        const response = await api.get('/habilidades')
        setSkills(response.data.map(normalizeSkill))
      } catch (error) {
        setErrorMessage('Nao foi possivel carregar as habilidades. Tente novamente.')
      } finally {
        setIsLoading(false)
      }
    }

    loadSkills()
  }, [])

  const term = search.trim().toLowerCase()
  const filteredSkills = !term
    ? skills
    : skills.filter((skill) => skill.habilidade.toLowerCase().includes(term))

  const learnedCount = skills.filter((skill) => skill.status).length

  function handleSearchChange(value) {
    setSearchInput(value)

    if (!value.trim()) {
      setSearch('')
    }
  }

  function handleSearchSubmit(event) {
    event.preventDefault()
    setSearch(searchInput)
  }

  function openCreateModal() {
    setErrorMessage('')
    setModalMode('create')
    setSelectedSkill(null)
    setIsModalOpen(true)
  }

  function openEditModal(skill) {
    setErrorMessage('')
    setModalMode('edit')
    setSelectedSkill(skill)
    setIsModalOpen(true)
  }

  function closeModal() {
    if (isSaving) {
      return
    }

    setIsModalOpen(false)
    setSelectedSkill(null)
  }

  async function handleSubmitSkill(formData) {
    const payload = {
      habilidade: formData.habilidade.trim(),
      status: Boolean(formData.status),
    }

    if (!payload.habilidade) {
      setErrorMessage('Digite o nome da habilidade antes de salvar.')
      return
    }

    try {
      setIsSaving(true)
      setErrorMessage('')

      if (modalMode === 'edit' && selectedSkill) {
        const response = await api.put(`/habilidades/${selectedSkill.id}`, payload)

        setSkills((current) =>
          current.map((skill) =>
            skill.id === selectedSkill.id ? normalizeSkill(response.data) : skill,
          ),
        )
      } else {
        const response = await api.post('/habilidades', payload)
        setSkills((current) => [normalizeSkill(response.data), ...current])
      }

      setIsModalOpen(false)
      setSelectedSkill(null)
    } catch (error) {
      setErrorMessage('Nao foi possivel salvar a habilidade. Tente novamente.')
    } finally {
      setIsSaving(false)
    }
  }

  async function handleToggleStatus(skill) {
    try {
      setPendingId(skill.id)
      setErrorMessage('')
      const response = await api.put(`/habilidades/${skill.id}`, {
        ...skill,
        status: !skill.status,
      })

      setSkills((current) =>
        current.map((item) => (item.id === skill.id ? normalizeSkill(response.data) : item)),
      )
    } catch (error) {
      setErrorMessage('Nao foi possivel atualizar o status da habilidade.')
    } finally {
      setPendingId(null)
    }
  }

  async function handleDeleteSkill(skill) {
    const confirmed = window.confirm(`Deseja excluir a habilidade "${skill.habilidade}"?`)

    if (!confirmed) {
      return
    }

    try {
      setPendingId(skill.id)
      setErrorMessage('')
      await api.delete(`/habilidades/${skill.id}`)
      setSkills((current) => current.filter((item) => item.id !== skill.id))
    } catch (error) {
      setErrorMessage('Nao foi possivel excluir a habilidade.')
    } finally {
      setPendingId(null)
    }
  }

  return (
    <main className="page-shell">
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="page-tag">Trabalho React Web</p>
          <h1>Gestor de Habilidades</h1>
          <p className="hero-text">
            Cadastre, pesquise e acompanhe as habilidades que voce ja domina ou ainda esta
            aprendendo.
          </p>
        </div>

        <button type="button" className="primary-button" onClick={openCreateModal}>
          Adicionar habilidade
        </button>
      </section>

      <SearchBar
        value={searchInput}
        onChange={handleSearchChange}
        onSubmit={handleSearchSubmit}
        total={filteredSkills.length}
        learnedCount={learnedCount}
      />

      {errorMessage ? <div className="feedback error">{errorMessage}</div> : null}

      {isLoading ? (
        <section className="feedback loading">Carregando habilidades...</section>
      ) : (
        <SkillList
          skills={filteredSkills}
          onToggleStatus={handleToggleStatus}
          onEdit={openEditModal}
          onDelete={handleDeleteSkill}
          pendingId={pendingId}
        />
      )}

      <SkillModal
        isOpen={isModalOpen}
        mode={modalMode}
        initialData={selectedSkill}
        onClose={closeModal}
        onSubmit={handleSubmitSkill}
        isSaving={isSaving}
      />
    </main>
  )
}
