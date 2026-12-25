import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CLIFlagsProcess = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/mocha/advanced/node/cliFlagsProcess';

  return (
    <>
      <PageLayout>
        <PageTitle title="CLI Flags & Process" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CLIFlagsProcess;
