import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BuiltIn = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/rspec/basics/matchers/builtIn';

  return (
    <>
      <PageLayout>
        <PageTitle title="Built-in Matchers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BuiltIn;
