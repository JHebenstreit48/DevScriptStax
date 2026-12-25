import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VertexAI = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/dataAI/vertexAI';

  return (
    <>
      <PageLayout>
        <PageTitle title="Vertex AI" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VertexAI;
