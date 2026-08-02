
import { Switch } from "./components/ui/switch";
import { useState ,useEffect} from "react";


function App() {

    const [enabled,setChecked] = useState(false);

    useEffect(()=>{
      chrome.storage.local.get(['analysisEnabled'],(result: { analysisEnabled?: boolean })=>{
        setChecked(result.analysisEnabled ?? false);
      });
    },[]);
    
    const handleClick = async (checked:boolean) => {
      setChecked(checked);
      
      await chrome.storage.local.set({
        analysisEnabled:checked,
      });

      const [tab] = await chrome.tabs.query({
        active:true,
        currentWindow: true,
      });

      if (!tab.id) return;

      chrome.tabs.sendMessage(tab.id, {
        action: checked?"showButton" : "hideButton"
      })
    }

  return (
    <>
      <div className="h-50 w-50 static">
        <Switch className={'absolute top-0 right-0'} checked={enabled} onCheckedChange={handleClick} />
      </div>
    </>
  )
}

export default App;
