import TabSwitcher from "../Exploration/TabSwitcher";

function TransitionApp() {
  return (
    <div className="min-h-full py-4 bg-mauve-500">
      <h1 className="text-center text-white text-3xl font-bold mb-3">
        NepalExplore Dashboard
      </h1>
      <TabSwitcher />
    </div>
  );
}

export default TransitionApp;
