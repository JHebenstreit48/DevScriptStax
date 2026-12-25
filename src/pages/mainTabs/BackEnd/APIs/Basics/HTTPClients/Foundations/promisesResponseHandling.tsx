import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PromisesResponseHandling = () => {
  const markdownFilePath = 'BackEnd/APIs/Basics/HTTPClients/Foundations/promisesResponseHandling';

  return (
    <>
      <PageLayout>
        <PageTitle title="Promises & Response Handling" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PromisesResponseHandling;
