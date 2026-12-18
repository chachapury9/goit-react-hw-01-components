import friends from "../friends.json";

export const Friendlist = ({ avatar, name, isOnline }) => {
  return (
    <>
      <ul class="friend-list">
        {friends.map((item) => {
          return (
            <>
              <li className="item">
                <span className="status">{String(item.isOnline)}</span>
                <img
                  className="avatar"
                  src={item.avatar}
                  alt="User avatar"
                  width="48"
                />
                <p className="name">{item.name}</p>
              </li>
            </>
          );
        })}
      </ul>
    </>
  );
};
