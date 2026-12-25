import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RspecRailsHelpers = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/advanced/frameworks/rspecRailsHelpers';

  return (
    <>
      <PageLayout>
        <PageTitle title="rspec-rails Helpers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RspecRailsHelpers;
