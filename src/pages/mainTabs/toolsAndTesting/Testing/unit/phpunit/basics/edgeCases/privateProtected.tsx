import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PrivateProtected = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/basics/edgeCases/privateProtected';

  return (
    <>
      <PageLayout>
        <PageTitle title="Private/Protected" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PrivateProtected;
