import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BreakpointsAndWatch = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/devtools/chromeDevtools/advanced/debugWorkflow/breakpointsAndWatch';

  return (
    <>
      <PageLayout>
        <PageTitle title="Breakpoints & Watch" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BreakpointsAndWatch;
