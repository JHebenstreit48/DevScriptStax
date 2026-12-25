import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RSpecConfigure = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/advanced/configuration/rspecConfigure';

  return (
    <>
      <PageLayout>
        <PageTitle title="RSpec.configure" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RSpecConfigure;
