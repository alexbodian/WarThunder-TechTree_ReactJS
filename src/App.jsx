import { Button, Input, Card, CardHeader, CardPreview, CardFooter } from '@fluentui/react-components'

export default function App() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Hello Fluent UI + Vite</h1>
      <Card>
        <CardHeader header="Quick Form" />
        <CardPreview>
          <Input placeholder="Enter your name" />
        </CardPreview>
        <CardFooter>
          <Button appearance="primary">Submit</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
