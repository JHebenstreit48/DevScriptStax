import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Exceptions = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/basics/edgeCases/exceptions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Exceptions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Exceptions;
