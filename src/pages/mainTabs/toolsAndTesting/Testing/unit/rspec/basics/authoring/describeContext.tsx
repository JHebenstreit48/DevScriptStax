import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DescribeContext = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/basics/authoring/describeContext';

  return (
    <>
      <PageLayout>
        <PageTitle title="describe & context" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DescribeContext;
