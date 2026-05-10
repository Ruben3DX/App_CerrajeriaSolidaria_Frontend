import { useEffect, useState } from 'react'
import { getUsers, updateUser, deleteUser } from '../../api/users_api'
import LoadingAnimation from '../../components/LoadingAnimation'
import ConfirmableModal from '../../components/ConfirmableModal'
import Notifications from '../../components/Notifications'
import SearchBarTableSimple from '../../components/SearchBarTableSimple'
import { HiOutlineUser, HiTrash } from 'react-icons/hi2'

function AdminUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [notification, setNotification] = useState(null)
  const [updatingUserId, setUpdatingUserId] = useState(null)
  const [pendingRoleChange, setPendingRoleChange] = useState(null)

  const isAdminRole = (role) => role === 1 || role === 'admin'
  const getRoleValue = (role) => (isAdminRole(role) ? 'admin' : 'user')
  const getRoleLabel = (role) => (getRoleValue(role) === 'admin' ? 'Admin' : 'Usuari')
  const getRoleSelectClassName = (role) => (
    getRoleValue(role) === 'admin'
      ? 'border-success-content bg-success text-success-content focus:border-success focus:outline-success'
      : 'border-info-content bg-info text-info-content focus:border-info focus:outline-info'
  )

  // Obtencion de los usuarios de la APP
  useEffect(() => {
    getUsers()
      .then(response => setUsers(response.data))
      .catch(err => {
        console.error(err)
        setUsers([])
      })
      .finally(() => setLoading(false))
  }, [])

  const handleRoleChange = (user, newRole) => {
    const newRoleName = newRole === 'admin' ? 'Admin' : 'Usuari'

    setUpdatingUserId(user.id)
    updateUser(user.id, { role: newRole })
      .then(() => {
        getUsers()
          .then(response => setUsers(response.data))
        setNotification({ id: Date.now(), type: "success", message: `Rol canviat a ${newRoleName} correctament`})
      })
      .catch(err => {
        console.error(err)
        setNotification({ id: Date.now(), type: "error", message: `No s'ha pogut canviar el rol a ${newRoleName}`})
      })
      .finally(() => {
        setUpdatingUserId(null)
        setPendingRoleChange(null)
      })
  }

  const handleDelete = (user) => {
    deleteUser(user.id)
      .then(() => {
        getUsers()
          .then(response => setUsers(response.data))
        setNotification({ id: Date.now(), type: "success", message: `Usuari eliminat correctament`})
      })
      .catch(err => {
        console.error(err)
        setNotification({ id: Date.now(), type: "error", message: `No s'ha pogut eliminar l'usuari`})
      })
  }

  return loading
    ? <LoadingAnimation />
    : (
    <div>
      {notification && (
        <Notifications key={notification.id} type={notification.type} message={notification.message} onClose={() => setNotification(null)}/>
      )}
      {pendingRoleChange && (
        <dialog className="modal modal-open" role="dialog" aria-modal="true">
          <div className="modal-box max-h-[calc(100dvh-2rem)] w-[calc(100vw-1.5rem)] max-w-lg overflow-y-auto p-4 sm:w-11/12 sm:p-6">
            <h3 className="font-bold text-lg">Canviar rol de l&apos;usuari</h3>
            <p className="py-4 break-words">
              {`Segur que vols canviar el rol de l'usuari "${pendingRoleChange.user.name}" de ${getRoleLabel(pendingRoleChange.user.role)} a ${getRoleLabel(pendingRoleChange.newRole)}?`}
            </p>
            <div className="modal-action flex-col gap-2 sm:flex-row">
              <div className="w-full sm:w-auto">
                <button
                  type="button"
                  className="btn w-full sm:w-auto"
                  onClick={() => setPendingRoleChange(null)}
                >
                  Cancel·lar
                </button>
              </div>
              <button
                type="button"
                className="btn btn-error w-full sm:w-auto"
                onClick={() => handleRoleChange(pendingRoleChange.user, pendingRoleChange.newRole)}
              >
                Confirmar
              </button>
            </div>
          </div>
        </dialog>
      )}
      <div className='w-full flex flex-row justify-between mb-5'>
        <h1 className='text-2xl font-bold text-base-content'>Usuaris</h1>
        <div className='badge badge-lg badge-primary badge-outline gap-2'>
          <HiOutlineUser className="size-4" />
          <span>{users.length} usuari{users.length !== 1 ? 's' : ''}</span>
        </div>
      </div>

      <SearchBarTableSimple
        data={users}
        searchFields={['name', 'last_name_one', 'last_name_second', 'dni', 'phone', 'email', 'address', 'zip_code']}
        placeholder='Buscar usuari...'
        inputClassName='flex flex-col md:flex-row gap-4 w-full mb-5 input'
      >
        {(filteredUsers) => (
          <>
            {/* Tabla de usuarios */}
            <div className="overflow-x-auto border border-base-300 bg-base-100 rounded-lg shadow-md">
              <table className="table">
                <thead>
                    <tr className='text-neutral'>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>1r Cognom</th>
                        <th>2n Cognom</th>
                        <th>DNI</th>
                        <th>Telèfon</th>
                        <th>Correu</th>
                        <th>Adreça</th>
                        <th>Codi Postal</th>
                        <th>Rol</th>
                        <th>Accions</th>
                    </tr>
                </thead>
                <tbody>
                  {filteredUsers.length > 0 ? filteredUsers.map((user) => (
                    <tr key={user.id} className='hover:bg-[#F9F6F5]'>
                      <td className='border-base-300'>{user.id}</td>
                      <td className='border-base-300'>{user.name || ''}</td>
                      <td className='border-base-300'>{user.last_name_one || ''}</td>
                      <td className='border-base-300'>{user.last_name_second || ''}</td>
                      <td className='border-base-300'>{user.dni || ''}</td>
                      <td className='border-base-300'>{user.phone || ''}</td>
                      <td className='border-base-300'>{user.email}</td>
                       <td className='border-base-300'>{user.shipping_address || ''}</td>
                       <td className='border-base-300'>{user.shipping_zip_code || ''}</td>
                      <td className='border-base-300'>
                        <select
                          value={getRoleValue(user.role)}
                          onChange={(event) => {
                            const newRole = event.target.value
                            if (newRole === getRoleValue(user.role)) return
                            setPendingRoleChange({ user, newRole })
                          }}
                          disabled={updatingUserId === user.id}
                          className={`select select-sm w-28 text-center font-semibold ${getRoleSelectClassName(user.role)}`}
                          style={{ textAlignLast: 'center' }}
                          aria-label={`Canviar rol de ${user.name}`}
                        >
                          <option value="admin">Admin</option>
                          <option value="user">Usuari</option>
                        </select>
                      </td>
                      <td className='border-base-300'>
                        <div className='flex items-center gap-2'>
                          <ConfirmableModal
                            title="Eliminar usuari"
                            message={`Segur que vols eliminar l'usuari "${user.name}"? Aquesta acció no es pot desfer.`}
                            onConfirm={() => handleDelete(user)}
                          >
                            <button className="text-base-400 hover:text-error-content transition-colors cursor-pointer">
                              <HiTrash className="size-6" />
                            </button>
                          </ConfirmableModal>
                        </div>
                      </td>
                    </tr>
                  )) :
                    <tr>
                      <td colSpan={11} className='p-6'>
                        <div className='w-full flex justify-center items-center gap-2'>
                          <p>No s'ha trobat cap usuari</p>
                        </div>
                      </td>
                    </tr>}
                </tbody>
              </table>
            </div>
          </>
        )}
      </SearchBarTableSimple>
    </div>
  )
}

export default AdminUsers
