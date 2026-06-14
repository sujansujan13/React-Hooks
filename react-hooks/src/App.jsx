import React from "react";
import Index from "./HOOKS/1.UseState/Index";
import IndexSecond from "./HOOKS/1.UseState/IndexSecond";
import UseEffectIndex from "./HOOKS/2.UseEffect/UseEffectIndex";
import { WithoutContext } from "./HOOKS/3.UseContext/WithoutContext";
import { WithContext } from "./HOOKS/3.UseContext/WithContext";
import WithoutReducer from "./HOOKS/4.UseReducer/WithoutReducer";
import WithReducer from "./HOOKS/4.UseReducer/WithReducer";
import UseRef from "./HOOKS/5.UseRef/UseRef";
import UseRef2 from "./HOOKS/5.UseRef/UseRef2";
import FocusInput from "./HOOKS/5.UseRef/FocusInput";
import PreviousValueTracker from "./HOOKS/5.UseRef/PreviousValueTracker";
import Timer from "./HOOKS/5.UseRef/Timer";
import FormWithRefs from "./HOOKS/5.UseRef/FormWithRefs";
import VideoPlayer from "./HOOKS/5.UseRef/VideoPlayer";
import { UseImperative } from "./HOOKS/6.UseImperative/UseImperative";
import UseLayoutEffect from "./HOOKS/7.UseLayoutEffect/UseLayoutEffect";
import TooltipImp from "./HOOKS/7.UseLayoutEffect/TooltipImp";
import { DynamicBox } from "./HOOKS/8.UseInsertionEffect/DynamicBox";
import UseInsertionEffect from "./HOOKS/8.UseInsertionEffect/UseInsertionEffect";
import UseId from "./HOOKS/9.UseId/UseId";
import UseTransition from "./HOOKS/10.UseTransition/UseTransition";
import WithoutTransition from "./HOOKS/10.UseTransition/WithoutUseTransition";
import TransitionApp from "./HOOKS/10.UseTransition/Examples/Exploration/TransitionApp";
import UseDeffferedValue from "./HOOKS/11.UseDeffferedValue/UseDeffferedValue";
import SearchApp from "./HOOKS/11.UseDeffferedValue/SearchApp";
import UseSyncExternalStore from "./HOOKS/12.UseSyncExternalStore/UseSyncExternalStore";

const App = () => {
  return (
    <div className="w-full h-full">
      <Index />
      <IndexSecond />
      <UseEffectIndex />
      <WithoutContext />
      <WithContext />
      <WithoutReducer />
      <WithReducer />
      <UseRef />
      <UseRef2 />
      <FocusInput />
      <PreviousValueTracker />
      <Timer />
      <FormWithRefs />
      <VideoPlayer />
      <UseImperative />
      <UseLayoutEffect />
      <TooltipImp />
      <UseInsertionEffect />
      <DynamicBox />
      <UseId />
      <WithoutTransition />
      <UseTransition />
      <TransitionApp />
      <UseDeffferedValue />
      <SearchApp />
      <UseSyncExternalStore />
    </div>
  );
};

export default App;
