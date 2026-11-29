import { Badge, Card, CardContent, CardHeader, CardTitle, Grid, Row, Stack } from "../src/index.js";

export default { title: "Foundations/Layout" };

const Tile = ({ children }) => (
  <Card variant="glass" padding="sm">
    {children}
  </Card>
);

export const StackGaps = {
  render: () => (
    <Row gap={8} align="start">
      {[1, 2, 3, 4, 6, 8].map((gap) => (
        <Stack key={gap} gap={gap} className="w-24">
          <Badge>gap {gap}</Badge>
          <Tile>A</Tile>
          <Tile>B</Tile>
          <Tile>C</Tile>
        </Stack>
      ))}
    </Row>
  ),
};

export const RowWrapsAndSpreads = {
  render: () => (
    <Stack gap={6}>
      <Row gap={2}>
        {Array.from({ length: 14 }, (_, i) => (
          <Badge key={i}>chip {i + 1}</Badge>
        ))}
      </Row>
      <Row justify="between" wrap={false}>
        <Badge>left</Badge>
        <Badge>right</Badge>
      </Row>
    </Stack>
  ),
};

export const GridColumns = {
  render: () => (
    <Grid cols={{ base: 1, sm: 2, lg: 4 }}>
      {Array.from({ length: 8 }, (_, i) => (
        <Tile key={i}>Tile {i + 1}</Tile>
      ))}
    </Grid>
  ),
};

export const BreathingGlow = {
  render: () => (
    <Row gap={6}>
      <Card variant="glass" padding="md" className="animate-breathe">
        animate-breathe
      </Card>
      <Card variant="glass" padding="md" className="animate-breathe-soft">
        animate-breathe-soft
      </Card>
    </Row>
  ),
};

export const CardGap = {
  render: () => (
    <Row gap={6} align="start">
      <Card gap={3} padding="sm" className="w-56">
        <Badge>Card gap 3</Badge>
        <p className="text-body text-fg-muted">Children stack, no wrapper.</p>
      </Card>
      <Card className="w-56">
        <CardHeader>
          <CardTitle>CardContent gap 4</CardTitle>
        </CardHeader>
        <CardContent gap={4}>
          <Badge>one</Badge>
          <Badge>two</Badge>
        </CardContent>
      </Card>
    </Row>
  ),
};
