// Action Types
export const actionTypes = {
  // Trip actions
  SET_TRIP_DATA: "SET_TRIP_DATA",
  UPDATE_TRIP_DATA: "UPDATE_TRIP_DATA",
  CLEAR_TRIP_DATA: "CLEAR_TRIP_DATA",

  // Destination actions
  SET_DESTINATIONS: "SET_DESTINATIONS",
  ADD_SELECTED_DESTINATION: "ADD_SELECTED_DESTINATION",
  REMOVE_SELECTED_DESTINATION: "REMOVE_SELECTED_DESTINATION",
  CLEAR_SELECTED_DESTINATIONS: "CLEAR_SELECTED_DESTINATIONS",

  // Hotel actions
  SET_HOTELS: "SET_HOTELS",
  ADD_SELECTED_HOTEL: "ADD_SELECTED_HOTEL",
  REMOVE_SELECTED_HOTEL: "REMOVE_SELECTED_HOTEL",
  CLEAR_SELECTED_HOTELS: "CLEAR_SELECTED_HOTELS",

  // Itinerary actions
  SET_ITINERARY: "SET_ITINERARY",
  UPDATE_ITINERARY_ITEM: "UPDATE_ITINERARY_ITEM",
  TOGGLE_TRANSPORT: "TOGGLE_TRANSPORT",
  CLEAR_ITINERARY: "CLEAR_ITINERARY",

  // UI state actions
  SET_LOADING: "SET_LOADING",
  SET_ERROR: "SET_ERROR",
  CLEAR_ERROR: "CLEAR_ERROR",

  // User actions
  SET_USER: "SET_USER",
  LOGOUT: "LOGOUT",
};

// Initial State
export const initialState = {
  // Trip data
  trip: {
    city: null,
    departureDate: null,
    returnDate: null,
    budget: null,
    peopleCount: null,
    destinationCategories: [],
  },

  // Destinations
  availableDestinations: [],
  selectedDestinations: [],

  // Hotels
  availableHotels: [],
  selectedHotels: [],

  // Itinerary
  itinerary: [],

  // UI state
  loading: false,
  error: null,

  // User
  user: null,
};

// Reducer
export const appReducer = (state, action) => {
  switch (action.type) {
    // Trip actions
    case actionTypes.SET_TRIP_DATA:
      return {
        ...state,
        trip: action.payload,
      };

    case actionTypes.UPDATE_TRIP_DATA:
      return {
        ...state,
        trip: {
          ...state.trip,
          ...action.payload,
        },
      };

    case actionTypes.CLEAR_TRIP_DATA:
      return {
        ...state,
        trip: initialState.trip,
      };

    // Destination actions
    case actionTypes.SET_DESTINATIONS:
      return {
        ...state,
        availableDestinations: action.payload,
      };

    case actionTypes.ADD_SELECTED_DESTINATION:
      return {
        ...state,
        selectedDestinations: [...state.selectedDestinations, action.payload],
      };

    case actionTypes.REMOVE_SELECTED_DESTINATION:
      return {
        ...state,
        selectedDestinations: state.selectedDestinations.filter(
          (id) => id !== action.payload
        ),
      };

    case actionTypes.CLEAR_SELECTED_DESTINATIONS:
      return {
        ...state,
        selectedDestinations: [],
      };

    // Hotel actions
    case actionTypes.SET_HOTELS:
      return {
        ...state,
        availableHotels: action.payload,
      };

    case actionTypes.ADD_SELECTED_HOTEL:
      return {
        ...state,
        selectedHotels: [...state.selectedHotels, action.payload],
      };

    case actionTypes.REMOVE_SELECTED_HOTEL:
      return {
        ...state,
        selectedHotels: state.selectedHotels.filter(
          (id) => id !== action.payload
        ),
      };

    case actionTypes.CLEAR_SELECTED_HOTELS:
      return {
        ...state,
        selectedHotels: [],
      };

    // Itinerary actions
    case actionTypes.SET_ITINERARY:
      return {
        ...state,
        itinerary: action.payload,
      };

    case actionTypes.UPDATE_ITINERARY_ITEM:
      return {
        ...state,
        itinerary: state.itinerary.map((item) =>
          item.id === action.payload.id
            ? { ...item, ...action.payload.updates }
            : item
        ),
      };

    case actionTypes.TOGGLE_TRANSPORT:
      return {
        ...state,
        itinerary: state.itinerary.map((item) =>
          item.id === action.payload.id
            ? { ...item, isEnabled: action.payload.isEnabled }
            : item
        ),
      };

    case actionTypes.CLEAR_ITINERARY:
      return {
        ...state,
        itinerary: [],
      };

    // UI state actions
    case actionTypes.SET_LOADING:
      return {
        ...state,
        loading: action.payload,
      };

    case actionTypes.SET_ERROR:
      return {
        ...state,
        error: action.payload,
      };

    case actionTypes.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      };

    // User actions
    case actionTypes.SET_USER:
      return {
        ...state,
        user: action.payload,
      };

    case actionTypes.LOGOUT:
      return {
        ...initialState,
      };

    default:
      return state;
  }
};
