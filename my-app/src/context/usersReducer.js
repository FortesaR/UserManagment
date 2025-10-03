export const initialState = { users: [], loaded: false, error: null };

export function usersReducer(state, action) {
  switch (action.type) {
    case "SET_USERS":
      return { ...state, users: action.payload, loaded: true, error: null };
    case "ADD_USERS":
      if (state.users)
        return { ...state, users: [action.payload, ...state.users] };
    case "UPDATE_USERS":
      return {
        ...state,
        users: state.users.map((u) =>
          u.id === action.payload.id ? action.payload : u
        ),
      };
    case "DELETE_USER":
      return {
        ...state,
        users: state.users.filter((u) => u.id !== action.payload),
      };
    case "ERROR":
      return {
        ...state,
        error: action.payload,
        loaded: true,
      };

    default:
      return state;
  }
}
