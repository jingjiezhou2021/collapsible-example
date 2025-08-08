
import { CollapsibleFilter } from "@/components/collapsible-filter";
import { useEffect, useState } from "react";

export default function Home() {
  const [mapObj, setMap] = useState<Map<string, string>>();
  useEffect(() => {
    setMap(new Map([["John", "abc"]]));
  }, []);
  return (
    <div>
      <h2 className="text-red-800">
        using <code>Array.from(map.entries())</code>
      </h2>
      <CollapsibleFilter title="test1">
        {Array.from(mapObj?.entries() ?? []).map((kv) => {
          return (
            <div className="text-red-400">
              <p>name:{kv[0]}</p>
              <p>tag:{kv[1]}</p>
            </div>
          );
        })}
      </CollapsibleFilter>
      <h2 className="text-blue-800">
        using <code>map.entries()</code>
      </h2>
      <CollapsibleFilter title="test2">
        {mapObj?.entries().map((kv) => {
          return (
            <div className="text-blue-300">
              <p>name:{kv[0]}</p>
              <p>tag:{kv[1]}</p>
            </div>
          );
        })}
      </CollapsibleFilter>

      <h2>outside of collapsible filter</h2>
      {mapObj?.entries().map((kv) => {
        return (
          <div className="text-orange-400">
            <p>name:{kv[0]}</p>
            <p>tag:{kv[1]}</p>
          </div>
        );
      })}
    </div>
  );
}
