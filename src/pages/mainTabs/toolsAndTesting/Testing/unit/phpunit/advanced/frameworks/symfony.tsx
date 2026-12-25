import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Symfony = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/advanced/frameworks/symfony';

  return (
    <>
      <PageLayout>
        <PageTitle title="Symfony Integration" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Symfony;
