import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LoadStress = () => {
  const markdownFilePath = 'BackEnd/Databases/MongoDB/testing/dataWorkflows/loadStress';

  return (
    <>
      <PageLayout>
        <PageTitle title="Load & Stress (k6/Artillery)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LoadStress;
