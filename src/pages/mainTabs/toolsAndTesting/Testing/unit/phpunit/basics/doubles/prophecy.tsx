import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Prophecy = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/basics/doubles/prophecy';

  return (
    <>
      <PageLayout>
        <PageTitle title="Prophecy" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Prophecy;
