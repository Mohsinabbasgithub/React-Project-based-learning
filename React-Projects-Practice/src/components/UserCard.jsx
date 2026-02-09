//This component receives props, displays user data,
//  and uses conditional rendering to show active/inactive status with different colors.
function UserCard({ name, role, isActive }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Role: {role}</p>

      {isActive ? (
        <p style={{ color: "green" }}>Status: Active</p>
      ) : (
        <p style={{ color: "red" }}>Status: Inactive</p>
      )}
    </div>
  );
}

export default UserCard;

