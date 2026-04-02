import { useReducer } from "react";

const initialState = {
  name: "",
  email: "",
  address: "",
  city: "",
  currentStep: 1,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_FIELD":
      return { ...state, [action.field]: action.value };
    case "NEXT_STEP":
      return { ...state, currentStep: state.currentStep + 1 };
    case "PREV_STEP":
      return { ...state, currentStep: state.currentStep - 1 };
    case "RESET":
      return initialState;
    default:
      return state;
  }
}

export default function MultiStepFormPage() {
  const [state, dispatch] = useReducer(reducer, initialState);

  function handleChange(e) {
    dispatch({
      type: "SET_FIELD",
      field: e.target.name,
      value: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Form submitted successfully");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl bg-white rounded-3xl shadow-xl p-8 space-y-6"
      >
        <h1 className="text-3xl font-bold text-gray-800">Multi-Step Form</h1>
        <p className="text-gray-500">Step {state.currentStep} of 3</p>

        {state.currentStep === 1 && (
          <div className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={state.name}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={state.email}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        )}

        {state.currentStep === 2 && (
          <div className="space-y-4">
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={state.address}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
            />
            <input
              type="text"
              name="city"
              placeholder="City"
              value={state.city}
              onChange={handleChange}
              className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>
        )}

        {state.currentStep === 3 && (
          <div className="bg-gray-50 rounded-2xl p-5 space-y-3">
            <h2 className="text-xl font-semibold text-gray-800">Review Data</h2>
            <p><span className="font-semibold">Name:</span> {state.name}</p>
            <p><span className="font-semibold">Email:</span> {state.email}</p>
            <p><span className="font-semibold">Address:</span> {state.address}</p>
            <p><span className="font-semibold">City:</span> {state.city}</p>
          </div>
        )}

        <div className="flex justify-between gap-4">
          <button
            type="button"
            onClick={() => dispatch({ type: "PREV_STEP" })}
            disabled={state.currentStep === 1}
            className="px-5 py-3 rounded-xl bg-gray-200 disabled:opacity-50"
          >
            Previous
          </button>

          {state.currentStep < 3 ? (
            <button
              type="button"
              onClick={() => dispatch({ type: "NEXT_STEP" })}
              className="px-5 py-3 rounded-xl bg-indigo-600 text-white"
            >
              Next
            </button>
          ) : (
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-green-600 text-white"
            >
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}



