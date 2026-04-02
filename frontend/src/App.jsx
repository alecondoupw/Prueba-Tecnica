import { Tabs, List, Option, Content } from "./Components/Tabs";

function App() {
  return (
    <Tabs>
      {({ active, setActive }) => (
        <>
          <List>
            <Option value="home" active={active} setActive={setActive}>
              Home
            </Option>

            <Option value="settings" active={active} setActive={setActive}>
              Settings
            </Option>

            <Option value="profile" active={active} setActive={setActive}>
              Profile
            </Option>
          </List>

          <Content value="home" active={active}>
            Hola Home
          </Content>

          <Content value="settings" active={active}>
            Hola Settings
          </Content>

          <Content value="profile" active={active}>
            Hola Profile
          </Content>
        </>
      )}
    </Tabs>
  );
}

export default App;