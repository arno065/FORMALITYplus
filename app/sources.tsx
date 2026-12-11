import { checkedAt, sources } from '../src/rules';
import { Card, Page, PageHeading, SourceLink, Sub, T, styles } from '../src/ui';

export default function Sources() {
  return <Page>
    <PageHeading icon="book-open" title="Sources officielles" description="Consultez les textes et portails administratifs utilisés par FORMALITY+." />
    {Object.values(sources).map(source => <Card key={source.url}>
      <SourceLink source={source} /><Sub>{source.detail}</Sub><T style={styles.code}>Source consultée le {checkedAt}</T>
    </Card>)}
  </Page>;
}
